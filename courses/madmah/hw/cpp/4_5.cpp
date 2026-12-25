#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter a one digit number:" << endl;
    cin >> n;
    while (n < 1 || n > 9) {
        cout << "ERROR" << endl;
        cin >> n;
    }
    for (int row = n; row >= 1; row--) {
        for (int i = 0; i < n - row; i++)
            cout << "   ";              // 3 רווחים במקום "4, "
        for (int num = row; num > 1; num--)
            cout << num << ", ";
        cout << 1 << endl;              // האחרון, בלי פסיק
    }
    return 0;
}
