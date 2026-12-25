#include <iostream>
using namespace std;

enum MONTH { JAN = 1, FEB, MARCH, APRIL, MAY, JUNE, JULY, AUG, SEPT, OCT, NOV, DEC };

int main() {
    int month;
    cout << "Enter a number:" << endl;
    cin >> month;
    switch (month) {
    case FEB:
        cout << 28 << " days in the month" << endl;
        break;
    case APRIL:
    case JUNE:
    case SEPT:
    case NOV:
        cout << 30 << " days in the month" << endl;
        break;
    default:
        cout << 31 << " days in the month" << endl;
    }
    return 0;
}
