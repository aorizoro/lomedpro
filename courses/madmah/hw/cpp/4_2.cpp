#include <iostream>
using namespace std;

int main() {
    int maxSum, maxCount, num, sum = 0, count = 0;
    cout << "Enter 2 positive numbers:" << endl;
    cin >> maxSum;
    while (maxSum <= 0) {
        cout << "ERROR" << endl;
        cin >> maxSum;
    }
    cin >> maxCount;
    while (maxCount <= 0) {
        cout << "ERROR" << endl;
        cin >> maxCount;
    }
    cout << "Enter a list of numbers:" << endl;
    while (sum <= maxSum && count < maxCount) {    // ממשיכים רק כל עוד שני התנאים לא קרו
        cin >> num;
        sum += num;
        count++;
    }
    cout << sum << endl;
    return 0;
}
