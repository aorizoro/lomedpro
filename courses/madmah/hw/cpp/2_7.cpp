#include <iostream>
using namespace std;

int main() {
    int num, sum;
    cout << "Enter a three digit number:" << endl;
    cin >> num;
    sum = num % 10 + num / 10 % 10 + num / 100;   // אחדות, עשרות, מאות
    cout << "The sum is: " << sum << endl;
    return 0;
}
