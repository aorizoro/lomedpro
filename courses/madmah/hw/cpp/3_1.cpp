#include <iostream>
using namespace std;

int main() {
    int num, tens, ones;
    cout << "Enter a number:" << endl;
    cin >> num;
    if (num < 10 || num > 99) {
        cout << "ERROR" << endl;
        return 0;
    }
    tens = num / 10;
    ones = num % 10;
    if (tens % 2 == 1 && ones % 2 == 1)
        cout << "Odd digits only" << endl << tens + ones << endl;
    else if (tens % 2 == 0 && ones % 2 == 0)
        cout << "Even digits only" << endl << tens * ones << endl;
    else
        cout << "Mixed number" << endl;
    return 0;
}
