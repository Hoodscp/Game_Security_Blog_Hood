---
title: "게임 네트워크 패킷 암호화 및 리플레이 공격 방어 분석"
date: "2026-08-25"
category: "Network Security"
tags: ["Game Security", "Packet Analysis", "Reverse Engineering", "Wireshark", "Cryptography"]
summary: "온라인 게임의 UDP/TCP 프로토콜 분석과 패킷 변조 및 리플레이 공격을 방어하기 위한 커스텀 암호화 계층 설계 방안을 다룹니다."
author: "HoodSec"
coverImage: ""
featured: false
---

# 📡 게임 네트워크 패킷 암호화 및 무결성 검증

온라인 멀티플레이 게임에서 클라이언트-서버 간 통신 데이터는 치팅 프로그램(예: 패킷 스니핑, 텔레포트 핵, 아이템 복사)의 주요 공격 대상입니다. 신뢰할 수 없는 클라이언트로부터 서버를 보호하기 위한 프로토콜 보안 메커니즘을 살펴봅니다.

---

## 1. 패킷 구조 및 헤더 설계

안전한 게임 프로토콜은 기본 전송 계층 위에 다음과 같은 보안 헤더를 포함합니다:

```cpp
#pragma pack(push, 1)
struct SecurePacketHeader {
    uint16_t magic;         // 프로토콜 식별 매직 넘버 (e.g. 0x5348)
    uint16_t opcode;        // 메시지 식별자
    uint32_t sequence;      // 순차 시퀀스 번호 (리플레이 공격 방지)
    uint32_t timestamp;     // 클라이언트 발송 타임스탬프
    uint32_t payloadLength; // 암호화된 페이로드 길이
    uint8_t  hmac[16];      // SHA-256 HMAC 메시지 인증 코드 (절삭)
};
#pragma pack(pop)
```

---

## 2. 동적 키 교환 및 ChaCha20-Poly1305 스트림 암호화

로그인 및 세션 핸드셰이크 단계에서 ECDH(Elliptic Curve Diffie-Hellman)를 사용하여 세션별 고유 대칭키를 유도합니다.

```python
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import os

# 세션 키 생성 (32 바이트)
session_key = ChaCha20Poly1305.generate_key()
chacha = ChaCha20Poly1305(session_key)

# 논스(Nonce, 12 바이트) 생성 및 암호화
nonce = os.urandom(12)
plaintext = b'ACTION_PLAYER_CAST_SPELL:SpellId=904,TargetX=120.5,TargetY=45.2'
ciphertext = chacha.encrypt(nonce, plaintext, associated_data=b'HoodSecurityGameProtocol')

print(f"[+] Encrypted Ciphertext ({len(ciphertext)} bytes): {ciphertext.hex()}")
```

---

## 3. 리플레이 공격(Replay Attack) 방어 메커니즘

- **슬라이딩 윈도우(Sliding Window) 시퀀스 검증**: 이미 수신된 패킷 시퀀스는 즉시 폐기
- **타임스탬프 델타 유효 범위 검사**: 서버 시간과 차이가 설정된 임계치(예: 3000ms) 이상인 패킷 무효화
- **서버 권한 기반 시뮬레이션(Server-Authoritative)**: 클라이언트의 좌표 변경이나 데미지 요청을 서버가 물리 엔진으로 직접 재검증

> 💡 **보안 원칙**: "클라이언트는 절대 신뢰하지 않는다(Never Trust the Client)" 원칙을 철저히 준수해야 합니다.
