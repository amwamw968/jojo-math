---
id: arith-odd-even-squares
title: 奇偶数平方和与隔项平方差（拓展）
category: 计算
related: [arith-arithmetic-series, arith-sum-of-squares, arith-diff-of-squares]
prerequisites: [arith-sum-of-squares, arith-diff-of-squares]
---

# 奇偶数平方和与隔项平方差（拓展）

掌握自然数平方和与平方差之后，遇到「只要偶数平方」「只要奇数平方」或「相隔 2 的平方差」时，可以通过**提公因数**或**整体相减**快速转化。

### 方法
1. **偶数平方和**：每项提一个 $2^2=4$：
$$2^2+4^2+6^2+\cdots+(2n)^2=4\times(1^2+2^2+\cdots+n^2)=4\times\frac{n(n+1)(2n+1)}{6}$$

2. **奇数平方和**：用「全体的平方和」减去「偶数的平方和」：
$$1^2+3^2+5^2+\cdots+(2n-1)^2=\left(1^2+2^2+\cdots+(2n)^2\right)-\left(2^2+4^2+\cdots+(2n)^2\right)$$

3. **隔项平方差**：如 $20^2-18^2+16^2-14^2+\cdots+4^2-2^2$，每组差都是 $2$，提出公因数 $2$ 后变成等差数列。

### 例题
计算 $2^2+4^2+6^2+\cdots+20^2$：
$$=4\times(1^2+2^2+\cdots+10^2)=4\times\frac{10\times 11\times 21}{6}=4\times 385=1540$$

### 易错提醒
- 从偶数平方里提公因数时，提出来的是 $2^2=4$，不是 $2$。
- 算奇数平方和时，要先确认「全体」加到的最后一个偶数是 $2n$ 还是 $2n-2$。
