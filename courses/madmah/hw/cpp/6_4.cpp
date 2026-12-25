#include <iostream>
using namespace std;

int main() {
    double numbers[6];
    int indices[6];
    bool valid;
    cout << "Enter 6 numbers between 0 and 1:" << endl;
    do {
        valid = true;
        for (int i = 0; i < 6 && valid; i++) {
            cin >> numbers[i];
            if (numbers[i] <= 0 || numbers[i] >= 1) {
                cout << "ERROR" << endl;
                valid = false;               // מתחילים את כולם מחדש
            }
        }
    } while (!valid);

    for (int i = 0; i < 6; i++) {
        int smaller = 0;                     // כמה מספרים קטנים ממנו
        for (int j = 0; j < 6; j++)
            if (numbers[j] < numbers[i])
                smaller++;
        indices[smaller] = i;                // זה בדיוק המקום שלו בסדר
    }
    cout << "Sorted indices:" << endl;
    for (int i = 0; i < 6; i++)
        cout << indices[i] << " ";
    cout << endl;
    return 0;
}
