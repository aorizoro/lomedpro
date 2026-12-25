#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    int num, prev = 0;
    bool sorted = true;
    srand(time(0));
    for (int i = 0; i < 10; i++) {
        num = rand() % 1000 + 1;     // 1 עד 1000
        cout << num << " ";
        if (num < prev)              // מספיק זוג אחד שיורד
            sorted = false;
        prev = num;
    }
    cout << endl;
    if (sorted)
        cout << "Sorted list" << endl;
    else
        cout << "Not sorted list" << endl;
    return 0;
}
