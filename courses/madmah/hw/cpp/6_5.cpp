#include <iostream>
using namespace std;

int main() {
    int set1[6], set2[6], difference[6], size = 0;
    cout << "Enter first 6 numbers:" << endl;
    for (int i = 0; i < 6; i++)
        cin >> set1[i];
    cout << "Enter next 6 numbers:" << endl;
    for (int i = 0; i < 6; i++)
        cin >> set2[i];

    for (int i = 0; i < 6; i++) {
        bool found = false;
        for (int j = 0; j < 6; j++)
            if (set1[i] == set2[j])
                found = true;
        if (!found) {                  // רק אחרי שעברנו על כל set2
            difference[size] = set1[i];
            size++;
        }
    }
    cout << "Set difference is:" << endl;
    if (size == 0)
        cout << "Empty";
    for (int i = 0; i < size; i++)
        cout << difference[i] << " ";
    cout << endl;
    return 0;
}
