#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Enter two numbers:" << endl;
    cin >> a >> b;
    cout << a << "+" << b << "=" << a + b << endl;
    cout << a << "-" << b << "=" << a - b << endl;
    cout << a << "*" << b << "=" << a * b << endl;
    cout << a << "/" << b << "=" << (double)a / b << endl;
    return 0;
}
