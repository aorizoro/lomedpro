#include <iostream>
using namespace std;

int main() {
    int a, b;
    double c;
    cout << "Enter two numbers:" << endl;
    cin >> a >> b;
    c = (5 * a + 3) / (6.0 * b + 2);   // 6.0 ולא 6, כדי שהחילוק יהיה ממשי
    cout << "C=" << c << endl;
    return 0;
}
