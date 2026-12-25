#include <iostream>
using namespace std;

int sumDigits(int num) {
    int sum = 0;
    while (num > 0) {
        sum += num % 10;
        num /= 10;
    }
    return sum;
}

int lastDigitID(int id) {
    int sum = 0, weight = 2;          // מתחילים מהספרה ה-8, והמשקל שלה 2
    while (id > 0) {
        sum += sumDigits(id % 10 * weight);
        weight = 3 - weight;          // מחליף בין 2 ל-1
        id /= 10;
    }
    return (10 - sum % 10) % 10;      // אם הסכום מסתיים ב-0, הספרה היא 0 ולא 10
}

int main() {
    int id;
    cout << "Enter your ID:" << endl;
    cin >> id;
    cout << "Your full ID is:" << endl;
    cout << id << lastDigitID(id) << endl;
    return 0;
}
