#include <iostream>
using namespace std;

int main() {
    int first, last, number;
    cout << "Enter 3 numbers:" << endl;
    cin >> first >> last >> number;
    if (number < first)
        cout << "smaller" << endl;
    else if (number > last)
        cout << "bigger" << endl;
    else
        cout << "between" << endl;
    return 0;
}
