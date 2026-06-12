# VPN流量检测系统

## 项目简介

基于：

- TLS指纹
- JA3/JA4
- QUIC
- WireGuard
- 时间序列

实现VPN检测。

---

## 技术栈

- Python
- Scapy
- PyShark
- XGBoost
- LightGBM

---

## 检测特征

### 一击命中特征

- WireGuard握手
- OpenVPN Opcode
- IPSec ESP

### 高置信度特征

- SNI-IP错配
- JA4异常
- QUIC User-Agent异常
