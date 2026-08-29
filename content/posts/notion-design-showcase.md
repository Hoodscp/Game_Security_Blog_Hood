---
title: "[디자인 테스트] 노션(Notion) 마크다운 추출 스타일 및 요소 검증 가이드"
date: "2026-08-29"
category: "Design System"
tags: ["Notion", "Markdown", "Design System", "Callout", "Code Highlight"]
summary: "노션에서 작성 후 Markdown으로 추출했을 때 제목, 콜아웃(Callout), 코드 블록, 체크리스트, 표(Table), 인용문 등 모든 요소가 블로그에 정상적으로 렌더링되는지 확인하는 종합 예시 포스트입니다."
author: "HoodSec"
coverImage: ""
featured: true
---

# 🚀 노션 마크다운 렌더링 & 스타일 검증

노션(Notion)에서 글을 작성하고 `.md`로 내보냈을 때, 블로그에서 모든 마크다운 요소들이 미려하고 가독성 높게 표시되는지 점검하기 위한 포스트입니다.

---

## 1. 텍스트 강조 및 인라인 스타일

노션에서 자주 사용하는 텍스트 서식 스타일을 테스트합니다.

- **굵은 텍스트(Bold)**: 중요한 핵심 키워드나 보안 취약점 이름
- *기울임 텍스트(Italic)*: 학술 용어 또는 라틴어/외래어 표기
- ~~취소선(Strikethrough)~~: 더 이상 사용되지 않는 레거시 API
- `인라인 코드(Inline Code)`: 함수명 `VirtualProtectEx()`, 주소값 `0x7FFF0000`, 레지스터 `RAX`
- **굵은 인라인 코드**: **`CR0.WP (Write Protect Bit)`**
- 하이퍼링크: [Google Security Blog](https://security.googleblog.com) 또는 [Hood GitHub](https://github.com)

---

## 2. 노션 스타일 콜아웃(Callouts) & 알림 박스

노션에서 이모지와 함께 제공되는 콜아웃 박스들이 블로그 테마에 맞춰 세련된 글래스모피즘 박스로 렌더링됩니다.

> 💡 **INFO: 정보 및 팁 (Tip Callout)**
> 노션에서 내보낸 기본 인용문이나 팁 박스는 시안(Cyan) 포인트 컬러와 함께 배경이 은은하게 빛나는 스타일로 변환됩니다.

> ⚠️ **WARNING: 보안 주의사항 (Warning Callout)**
> 커널 드라이버 로드 시 `DSE(Driver Signature Enforcement)` 우회는 시스템의 무결성을 손상시킬 수 있으므로 테스트 환경(VM)에서만 진행해야 합니다.

> 🛑 **DANGER: 위험 요소 (Danger Callout)**
> 임의의 물리 메모리(Physical Memory)를 직접 조작할 경우 블루스크린(BSOD `CRITICAL_STRUCTURE_CORRUPTION`)이 발생할 수 있습니다.

> 📝 **NOTE: 메모 및 참고사항 (Note Callout)**
> 이 문서는 노션 마크다운 표준 사양(CommonMark + GFM)을 기반으로 작성되었습니다.

---

## 3. 코드 블록 & 신택스 하이라이팅 (Syntax Highlighting)

개발자 및 보안 연구 블로그에서 가장 중요한 코드 블록 렌더링입니다. 우측 상단의 원클릭 복사 기능과 언어 뱃지를 지원합니다.

### C++ (Game Security Hooking Example)
```cpp
#include <windows.h>
#include <iostream>

// 메모리 보호 플래그를 변경하고 인라인 후킹을 설치하는 예제
bool InstallInlineHook(void* targetFunc, void* detourFunc, BYTE* originalBytes) {
    DWORD oldProtect;
    if (!VirtualProtect(targetFunc, 5, PAGE_EXECUTE_READWRITE, &oldProtect)) {
        std::cerr << "[-] VirtualProtect failed: " << GetLastError() << "\n";
        return false;
    }

    // 원본 5바이트 백업
    memcpy(originalBytes, targetFunc, 5);

    // E9 [Relative 32-bit Offset] JMP 인스트럭션 생성
    uintptr_t relativeOffset = (uintptr_t)detourFunc - ((uintptr_t)targetFunc + 5);
    *(BYTE*)targetFunc = 0xE9;
    *(uintptr_t*)((BYTE*)targetFunc + 1) = relativeOffset;

    VirtualProtect(targetFunc, 5, oldProtect, &oldProtect);
    std::cout << "[+] Hook successfully installed at: " << targetFunc << "\n";
    return true;
}
```

### x86-64 Assembly
```nasm
section .text
global HookStub

HookStub:
    pushfq                  ; 플래그 레지스터 보존
    push    rax             ; 범용 레지스터 백업
    push    rcx
    push    rdx
    push    r8
    push    r9
    
    ; 커스텀 보안 로직 호출
    lea     rcx, [rsp + 0x30]
    call    AntiCheatIntegrityCheck
    
    pop     r9
    pop     r8
    pop     rdx
    pop     rcx
    pop     rax
    popfq
    ret
```

### Python (Frida Memory Dumper Script)
```python
import frida
import sys

js_code = """
Interceptor.attach(Module.findExportByName("user32.dll", "SetCursorPos"), {
    onEnter: function(args) {
        console.log("[*] SetCursorPos called with X: " + args[0].toInt32() + ", Y: " + args[1].toInt32());
    }
});
"""

def on_message(message, data):
    print(f"[{message['type']}] -> {message}")

session = frida.attach("GameProcess.exe")
script = session.create_script(js_code)
script.on('message', on_message)
script.load()
print("[+] Frida script attached successfully. Press Ctrl+C to stop.")
sys.stdin.read()
```

---

## 4. 표 (Markdown Tables)

노션 데이터베이스나 표(Table)로 작성된 구조화된 데이터도 가독성 높은 테마 테이블로 표시됩니다.

| 오프셋 (Offset) | 구조체 멤버명 | 데이터 타입 | 설명 |
| :--- | :--- | :--- | :--- |
| `+0x000` | `ProcessId` | `HANDLE` | 대상 프로세스 고유 식별자 |
| `+0x008` | `ThreadListHead` | `LIST_ENTRY` | 프로세스 소속 스레드 링크드 리스트 |
| `+0x018` | `DirectoryTableBase` | `ULONG_PTR` | CR3 가상 메모리 페이지 디렉토리 베이스 |
| `+0x020` | `PEB` | `PVOID` | Process Environment Block 사용자 모드 주소 |
| `+0x028` | `MitigationFlags` | `ULONG` | ASLR, DEP, Exploit 완화 설정 비트필드 |

---

## 5. 할 일 목록 (To-Do Checklists)

노션의 체크리스트(`- [ ]`, `- [x]`) 렌더링입니다.

- [x] 블로그 기본 템플릿 및 레이아웃 구성
- [x] 노션 마크다운 파서 및 CSS 디자인 시스템 구축
- [x] 코드 신택스 하이라이팅 및 원클릭 복사 기능 구현
- [x] 실시간 태그 및 카테고리 필터링 구현
- [ ] 사용자 커스텀 폰트 및 추가 테마 색상 피드백 반영
- [ ] 다크/라이트 모드 토글 스위치 확장

---

## 6. 목록 구조 (순서 있는 목록 & 계층형 순서 없는 목록)

### 계층형 순서 없는 목록 (Unordered Lists)
- **1단계: 안티치트 탐지 계층**
  - 유저모드 (Ring 3) 탐지기
    - DLL 인젝션 모니터링 (`LdrRegisterDllNotification`)
    - 윈도우 API 후킹 무결성 검사
    - 프로세스 메모리 `PAGE_GUARD` 페이지 예외 감지
  - 커널모드 (Ring 0) 탐지기
    - `ObRegisterCallbacks` 프로세스 핸들 생성 필터링
    - `PsSetCreateProcessNotifyRoutineEx`

### 순서 있는 목록 (Ordered Lists)
1. 타겟 프로세스의 PE 헤더 파싱 (`IMAGE_NT_HEADERS`)
2. 익스포트 디렉토리(`IMAGE_DIRECTORY_ENTRY_EXPORT`) RVA 주소 획득
3. 함수 이름 서열(EAT)을 이진 탐색하여 원하는 API 오프셋 계산
4. 계산된 가상 주소(VA)를 기반으로 함수 원형 매핑

---

## 7. 접기 / 토글 목록 (Collapsible Details)

노션의 토글 리스트는 `<details>` 태그로 변환되며 깔끔한 아코디언 스타일로 펼쳐집니다.

<details>
<summary>🔍 <b>[클릭하여 펼치기] 커널 콜백 함수 등록 세부 정보</b></summary>

```c
OB_OPERATION_REGISTRATION opReg = {
    PsProcessType,
    OB_OPERATION_HANDLE_CREATE | OB_OPERATION_HANDLE_DUPLICATE,
    PreOperationCallback,
    PostOperationCallback
};
```
이 콜백을 등록하면 외부 프로세스가 게임 프로세스의 `PROCESS_VM_READ` 또는 `PROCESS_VM_WRITE` 권한을 요청할 때 가로채어 권한을 박탈(`Mask Out`)할 수 있습니다.
</details>

---

## 8. 인용문 (Blockquotes)

> "보안은 절대적인 상태가 아니라 끊임없이 진화하는 공격과 방어의 상호작용 과정이다."  
> — *Game Security Research Group*

---

## 9. 수식 (Math Equation)

노션에서 작성하는 수식 블록 및 인라인 수식 표기:

인라인 수식: $H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)$ (엔트로피 무결성 측정)

블록 수식:
$$
\text{RelativeOffset} = \text{TargetAddress} - (\text{HookAddress} + 5)
$$

---

## 10. 요약 및 결론

이 포스트를 통해 노션에서 작성한 글을 그대로 `.md` 파일로 복사하여 `content/posts/` 폴더에 넣었을 때의 시각적 디자인을 미리 점검할 수 있습니다. 색상, 폰트 크기, 행간, 마진 등 수정하고 싶은 부분이 있다면 언제든지 말씀해 주세요!
