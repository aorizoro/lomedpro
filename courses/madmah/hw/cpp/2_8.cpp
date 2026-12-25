#include <iostream>
using namespace std;

int main() {
    int h1, m1, s1, h2, m2, s2;
    int total;
    cout << "Enter flight takeoff:" << endl;
    cin >> h1 >> m1 >> s1;
    cout << "Enter flight duration:" << endl;
    cin >> h2 >> m2 >> s2;
    // הכול לשניות, ואז חוזרים לשעות, דקות ושניות
    total = (h1 + h2) * 3600 + (m1 + m2) * 60 + s1 + s2;
    cout << "Flight arrival is:" << endl;
    cout << total / 3600 % 24 << ":" << total / 60 % 60 << ":" << total % 60 << endl;
    return 0;
}
