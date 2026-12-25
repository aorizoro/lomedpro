#include <iostream>
using namespace std;

bool perfect(int num) {
    int sum = 0;
    for (int i = 1; i < num; i++)
        if (num % i == 0)
            sum += i;
    return sum == num;
}

void printPerfects(int max = 500) {     // ברירת מחדל: 500
    for (int i = 1; i < max; i++)
        if (perfect(i))
            cout << i << " ";
    cout << endl;
}

int main() {
    int num;
    cout << "Enter a number:" << endl;
    cin >> num;
    while (num <= 0) {
        cout << "ERROR" << endl;
        cin >> num;
    }
    printPerfects(num);
    printPerfects();
    return 0;
}
