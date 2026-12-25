#include <iostream>
using namespace std;

const int ROWS = 10, COLS = 5;

// האם המילה a באה אחרי המילה b במילון
bool isAfter(char a[], char b[]) {
    for (int i = 0; i < COLS; i++)
        if (a[i] != b[i])
            return a[i] > b[i];       // האות הראשונה ששונה מחליטה
    return false;                     // המילים זהות
}

void bubbleSort(char words[ROWS][COLS]) {
    for (int i = 0; i < ROWS - 1; i++)
        for (int j = 0; j < ROWS - 1 - i; j++)
            if (isAfter(words[j], words[j + 1]))
                for (int k = 0; k < COLS; k++) {     // מחליפים שורה שלמה
                    char temp = words[j][k];
                    words[j][k] = words[j + 1][k];
                    words[j + 1][k] = temp;
                }
}

int main() {
    char words[ROWS][COLS];
    bool valid = true;
    cout << "Enter 10 words:" << endl;
    for (int i = 0; i < ROWS; i++)
        for (int j = 0; j < COLS; j++) {
            cin >> words[i][j];
            if (words[i][j] < 'a' || words[i][j] > 'z')
                valid = false;
        }
    if (!valid) {
        cout << "ERROR" << endl;
        return 0;
    }
    bubbleSort(words);
    cout << "After sorting:" << endl;
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++)
            cout << words[i][j];
        cout << " ";
    }
    cout << endl;
    return 0;
}
