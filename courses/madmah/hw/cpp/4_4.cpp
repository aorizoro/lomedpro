#include <iostream>
using namespace std;

int main() {
    double x, power, sum = 0;
    int n, sign = 1;
    cout << "Enter 2 numbers:" << endl;
    cin >> x >> n;
    while (n <= 0) {
        cout << "ERROR" << endl;
        cin >> n;
    }
    power = x;
    for (int i = 1; i <= n; i++) {
        sum += sign * power / (2 * i - 1);
        power = power * x * x;      // מ-x בחזקת 1 ל-3, ל-5
        sign = -sign;
    }
    cout << sum << endl;
    return 0;
}
