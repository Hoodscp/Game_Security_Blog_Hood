---
title: "게임 보안 심층 분석: 커널 레벨 안티치트 메모리 보호 및 탐지 기법"
date: "2026-08-28"
category: "Anti-Cheat"
tags: ["Game Security", "Kernel Driver", "Reverse Engineering", "Memory Protection", "Windows Internals"]
summary: "현대 온라인 게임에서 사용되는 커널 드라이버(Ring 0) 기반 안티치트 솔루션의 아키텍처와 메모리 조작 탐지 메커니즘을 심층 분석합니다."
author: "HoodSec"
coverImage: ""
featured: true
---

# 🛡️ 커널 레벨 안티치트 메모리 보호 및 탐지 기법

최신 온라인 게임 보안 시스템은 유저모드(Ring 3)의 한계를 극복하기 위해 **Windows 커널 드라이버(Ring 0)** 레벨에서 프로세스 무결성을 보호하고 비인가 메모리 접근을 차단합니다. 본 문서에서는 안티치트의 핵심 방어 계층을 기술적으로 분석합니다.

---

## 1. 커널 레벨 접근 제어 (ObRegisterCallbacks)

윈도우 커널에서 제공하는 `ObRegisterCallbacks` 루틴을 사용하면, 타 프로세스가 게임 프로세스의 핸들을 생성하거나 복제할 때 호출되는 사전/사후 콜백(`Pre-Operation / Post-Operation Callback`)을 등록할 수 있습니다.

```c
OB_PREOP_CALLBACK_STATUS PreOpenProcessCallback(
    PVOID RegistrationContext,
    POB_PRE_OPERATION_INFORMATION OperationInformation
) {
    PEPROCESS TargetProcess = (PEPROCESS)OperationInformation->Object;
    
    // 게임 프로세스인지 검증
    if (IsGameProcess(TargetProcess)) {
        // PROCESS_VM_READ, PROCESS_VM_WRITE, PROCESS_SUSPEND_RESUME 권한 제거
        ACCESS_MASK DesiredAccess = OperationInformation->Parameters->CreateHandleInformation.DesiredAccess;
        
        DesiredAccess &= ~PROCESS_VM_READ;
        DesiredAccess &= ~PROCESS_VM_WRITE;
        DesiredAccess &= ~PROCESS_VM_OPERATION;
        
        OperationInformation->Parameters->CreateHandleInformation.DesiredAccess = DesiredAccess;
    }
    return OB_PREOP_SUCCESS;
}
```

> 💡 **주요 효과**: 악성 프로그램이 `OpenProcess()`를 호출하여 `PROCESS_ALL_ACCESS`를 요청하더라도, 커널 단계에서 핸들 권한이 강제로 마스킹되어 `ReadProcessMemory` / `WriteProcessMemory`가 거부됩니다.

---

## 2. 페이지 테이블 무결성 및 CR3 스캐닝

치트 툴들은 유저모드 API 필터링을 우회하기 위해 커스텀 취약 드라이버(BYOVD)를 로드하여 물리 메모리 주소를 직접 매핑하거나 CR3(Directory Table Base) 레지스터를 조작합니다.

안티치트는 주기적으로 다음 항목을 검증합니다:

1. **PML4/PDPT/PD/PT 페이지 테이블 권한 플래그 검사** (예: `User/Supervisor`, `Read/Write`, `NX(No-Execute)`)
2. **EPT(Extended Page Tables) 가상화 기반 후킹 여부 확인**
3. **PTE(Page Table Entry) 리매핑 및 Hidden Page 탐지**

```nasm
; CR3 레지스터 확인 루틴 예시
mov     rax, cr3
mov     rbx, qword [TargetProcess + 0x28] ; DirectoryTableBase
cmp     rax, rbx
jne     SuspiciousContextDetected
```

---

## 3. 유저모드 스레드 하이재킹 및 스택 검증

대부분의 코드 인젝션 기법은 원격 스레드 생성(`CreateRemoteThread`)이나 APC(Asynchronous Procedure Call) 큐잉을 사용합니다. 안티치트는 스레드 실행 시점의 RIP(Instruction Pointer) 및 콜스택(Callstack)을 추적합니다.

- **Stack Walking**: 스레드 스택의 리턴 주소가 서명된 정식 모듈 영역 내에 존재하는지 검증
- **RIP 위치 검사**: 실행 지점이 언매핑된(Unbacked) 메모리 영역(예: `VirtualAlloc`으로 할당된 힙 영역)인 경우 탐지

---

## 4. 요약 및 방어 권장사항

| 위협 벡터 | 공격 방식 | 안티치트 방어 기법 |
| :--- | :--- | :--- |
| 유저모드 핸들 | `OpenProcess(PROCESS_ALL_ACCESS)` | `ObRegisterCallbacks` 핸들 권한 마스킹 |
| DLL 인젝션 | `Manual Map Injection`, `Reflective DLL` | 메모리 페이지 속성 주기적 무결성 스캔 (`VAD Walk`) |
| 커널 BYOVD | 취약한 서명 드라이버를 악용한 커널 읽기/쓰기 | 차단 드라이버 목록(HVCI/VBS) 및 커널 풀 스캐닝 |

> ⚠️ **결론**: 최신 게임 보안은 단일 방어선이 아닌 유저모드 휴리스틱과 커널 모니터링이 결합된 심층 방어(Defense in Depth) 구조로 설계되어야 합니다.
