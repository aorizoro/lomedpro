#include <iostream>
using namespace std;

int main() {
    int num;
    int count[16] = { 0 };           // count[x]: כמה פעמים הגיע x
    bool good = true;
    cout << "Enter 15 numbers:" << endl;
    for (int i = 0; i < 15; i++) {
        cin >> num;
        if (num >= 1 && num <= 15)   // בלי הבדיקה היינו יוצאים מהמערך
            count[num]++;
    }
    for (int i = 1; i <= 15; i++)
        if (count[i] == 0)
            good = false;
    if (good)
        cout << "GOOD" << endl;
    else
        cout << "NOT GOOD" << endl;
    return 0;
}
