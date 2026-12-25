#include <iostream>
using namespace std;

int main() {
    int a, b;
    char op;
    cout << "Enter 2 numbers:" << endl;
    cin >> a >> b;
    cout << "Enter an operator:" << endl;
    cin >> op;
    switch (op) {
    case '+':
        cout << a << " + " << b << " = " << a + b << endl;
        break;
    case '-':
        cout << a << " - " << b << " = " << a - b << endl;
        break;
    case '*':
        cout << a << " * " << b << " = " << a * b << endl;
        break;
    case '/':
        cout << a << " / " << b << " = " << (double)a / b << endl;
        break;
    default:
        cout << "ERROR" << endl;
    }
    return 0;
}
