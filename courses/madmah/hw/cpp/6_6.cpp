#include <iostream>
using namespace std;

void countDigits(int numbers[], int n, int result[]) {
    for (int i = 0; i < 10; i++)
        result[i] = 0;
    for (int i = 0; i < n; i++) {
        int num = numbers[i];                          // עותק, כדי לא להרוס את המערך
        while (num > 0) {
            int digit = num % 10;
            result[digit] = result[digit] * 10 + digit;   // מוסיף עוד ספרה מימין
            num /= 10;
        }
    }
}

int main() {
    int numbers[7], result[10];
    bool valid = true;
    cout << "Enter 7 numbers:" << endl;
    for (int i = 0; i < 7; i++) {
        cin >> numbers[i];
        if (numbers[i] <= 0)
            valid = false;
    }
    if (!valid) {
        cout << "ERROR" << endl;
        return 0;
    }
    countDigits(numbers, 7, result);
    cout << "Output:" << endl;
    for (int i = 0; i < 10; i++)
        cout << result[i] << " ";
    cout << endl;
    return 0;
}
