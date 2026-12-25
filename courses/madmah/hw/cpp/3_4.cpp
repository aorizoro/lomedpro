#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cout << "Enter 3 numbers:" << endl;
    cin >> a >> b >> c;
    if (a + b <= c || a + c <= b || b + c <= a)      // קודם: האם זה בכלל משולש
        cout << "Cannot form a triangle" << endl;
    else if (a == b && b == c)
        cout << "Equilateral triangle" << endl;
    else if (a == b || b == c || a == c)
        cout << "Isosceles triangle" << endl;
    else
        cout << "Scalene triangle" << endl;
    return 0;
}
