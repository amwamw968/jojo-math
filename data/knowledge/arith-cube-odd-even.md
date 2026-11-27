---
id: arith-cube-odd-even
title: 奇偶数立方和与幂和对比（拓展）
category: 计算
related: [arith-sum-of-cubes, arith-sum-of-squares, arith-arithmetic-series]
prerequisites: [arith-sum-of-cubes, arith-sum-of-squares]
---

# 奇偶数立方和与幂和对比（拓展）

把自然数一次方、二次方、三次方的求和公式放在一起对比，能更快识别变形题并避免套错公式。

### 三大幂和对照
- 一次方和：$S_1=1+2+\cdots+n=\dfrac{n(n+1)}{2}$
- 二次方和：$S_2=1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}{6}$
- 三次方和：$S_3=1^3+2^3+\cdots+n^3=S_1^2=\left(\dfrac{n(n+1)}{2}\right)^2$

### 奇偶立方和转化
1. **偶数立方和**：每项提 $2^3=8$：
$$2^3+4^3+\cdots+(2m)^3=8\times(1^3+2^3+\cdots+m^3)=8\times\left(\frac{m(m+1)}{2}\right)^2$$
2. **奇数立方和**：用 $1^3$ 到 $(2m)^3$ 的全体立方和减去偶数立方和。

### 例题
计算 $1^3+3^3+5^3+7^3+9^3$：
先算 $1^3+\cdots+10^3=55^2=3025$，再算 $2^3+4^3+6^3+8^3+10^3=8\times(1+2+3+4+5)^2=8\times 225=1800$，相减得：
$$3025-1800=1225$$

### 易错提醒
- 偶数立方提取的是 $2^3=8$，不是 $2$ 或 $4$。
- 立方和是先求等差和再平方，平方和才是 $\dfrac{n(n+1)(2n+1)}{6}$，切勿混用。
