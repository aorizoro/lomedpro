#include <iostream>
using namespace std;

int main() {
    int num, right, left;
    bool good = true;
    cout << "Enter a number:" << endl;
    cin >> num;
    while (num <= 0) {
        cout << "ERROR" << endl;
        cin >> num;
    }
    while (num >= 10) {             // יש עוד זוג ספרות
        right = num % 10;
        left = num / 10 % 10;
        if (left - right != 1)
            good = false;
        num /= 10;
    }
    if (good)
        cout << "YES" << endl;
    else
        cout << "NO" << endl;
    return 0;
}
