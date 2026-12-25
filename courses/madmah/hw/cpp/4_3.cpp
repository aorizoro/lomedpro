#include <iostream>
using namespace std;

int main() {
    int n, a = 0, b = 1, next;
    cout << "Enter a number:" << endl;
    cin >> n;
    while (n < 0) {
        cout << "ERROR" << endl;
        cin >> n;
    }
    for (int i = 0; i <= n; i++) {     // n+1 איברים
        cout << a << " ";
        next = a + b;
        a = b;
        b = next;
    }
    cout << endl;
    return 0;
}
