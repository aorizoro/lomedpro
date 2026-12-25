#include <iostream>
using namespace std;

int main() {
    int num1, num2, num3, smallest, middle, biggest;
    cout << "Enter 3 numbers: " << endl;
    cin >> num1 >> num2 >> num3;

    smallest = num1;
    if (num2 < smallest)
        smallest = num2;
    if (num3 < smallest)
        smallest = num3;
    biggest = num1;
    if (num2 > biggest)
        biggest = num2;
    if (num3 > biggest)
        biggest = num3;
    middle = num1 + num2 + num3 - smallest - biggest;   // מי שנשאר

    cout << smallest << " " << middle << " " << biggest << endl;
    return 0;
}
