#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

bool isPrime(int num) {
    if (num < 2)
        return false;
    for (int i = 2; i < num; i++)
        if (num % i == 0)
            return false;
    return true;                  // רק אחרי שכל המחלקים נבדקו
}

int findPrime(int num) {
    while (!isPrime(num))
        num++;
    return num;
}

int main() {
    int num;
    srand(time(0));
    cout << "Enter number of values:" << endl;
    cin >> num;
    if (num <= 0)
        num = rand() % 91 + 10;   // 10 עד 100: יש 91 מספרים
    cout << "Table size: " << findPrime(num) << endl;
    return 0;
}
