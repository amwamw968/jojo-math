---
id: arith-telescoping-products
title: 裂项相消法求连续乘积和（拓展）
category: 计算
related: [arith-sum-of-products, arith-arithmetic-series, arith-sum-of-squares]
prerequisites: [arith-sum-of-products, arith-arithmetic-series]
---

# 裂项相消法求连续乘积和（拓展）

连续整数乘积求和的背后，其实是奥数里非常通用的**裂项相消**思想：把每一项改写成「后一项减前一项」的差，让中间项正负抵消。

### 方法
1. **两数连乘裂项**：
$$k(k+1)=\frac{1}{3}\Big[k(k+1)(k+2)-(k-1)k(k+1)\Big]$$
从 $k=1$ 加到 $k=n$，中间全部抵消，只剩头尾：
$$1\times 2+2\times 3+\cdots+n(n+1)=\frac{n(n+1)(n+2)}{3}$$

2. **三数连乘推广**：
$$1\times 2\times 3+2\times 3\times 4+\cdots+n(n+1)(n+2)=\frac{n(n+1)(n+2)(n+3)}{4}$$

3. **等差两数连乘**：如果相邻两因子相差 $d$（例如 $1\times 3+3\times 5+\cdots$），裂项后分子会产生公差 $2d$ 或 $3d$，记得除以相应的倍数。

### 例题
计算 $1\times 2\times 3+2\times 3\times 4+\cdots+10\times 11\times 12$：
$$=\frac{10\times 11\times 12\times 13}{4}=10\times 11\times 3\times 13=4290$$

### 易错提醒
- 几项连乘，公式分子就多补一项变成「$(m+1)$ 个连续整数相乘」，分母就除以 $(m+1)$。
- 如果算式不是从 $1$ 开始，必须用「从 $1$ 到末项」减去「从 $1$ 到缺口前一项」。
