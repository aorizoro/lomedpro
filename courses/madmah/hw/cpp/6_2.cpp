#include <iostream>
using namespace std;

int main() {
    int vector1[500], vector2[100];
    int size1, size2, times = 0;
    cout << "Enter size of first array:" << endl;
    cin >> size1;
    cout << "Enter first array values:" << endl;
    for (int i = 0; i < size1; i++)
        cin >> vector1[i];
    cout << "Enter size of second array:" << endl;
    cin >> size2;
    cout << "Enter second array values:" << endl;
    for (int i = 0; i < size2; i++)
        cin >> vector2[i];

    for (int i = 0; i <= size1 - size2; i++) {     // כל מקום שאפשר להתחיל בו
        bool same = true;
        for (int j = 0; j < size2; j++)
            if (vector1[i + j] != vector2[j])
                same = false;
        if (same)
            times++;
    }
    cout << "Result: " << times << " times" << endl;
    return 0;
}
