#include <iostream>
using namespace std;

// קולטת עד 10 מספרים בסדר יורד, ומחזירה כמה נקלטו
int input(int arr[]) {
    int size, num;
    bool valid;
    do {
        size = 0;
        valid = true;
        do {
            cin >> num;
            if (num != 0) {
                arr[size] = num;
                size++;
            }
        } while (num != 0 && size < 10);
        for (int i = 0; i < size; i++)
            if (arr[i] < 0 || (i > 0 && arr[i] >= arr[i - 1]))
                valid = false;
        if (!valid)
            cout << "ERROR" << endl;
    } while (!valid);
    return size;
}

// ממזגת שני מערכים בסדר לא עולה, ומחזירה את הגודל החדש
int merge(int a[], int sizeA, int b[], int sizeB, int c[]) {
    int i = 0, j = 0, k = 0;
    while (i < sizeA && j < sizeB) {
        if (a[i] >= b[j]) {           // הגדול קודם
            c[k] = a[i];
            i++;
        }
        else {
            c[k] = b[j];
            j++;
        }
        k++;
    }
    for (; i < sizeA; i++, k++)
        c[k] = a[i];
    for (; j < sizeB; j++, k++)
        c[k] = b[j];
    return k;
}

int main() {
    int v1[10], v2[10], v3[10], temp[20], merged[30];
    int s1, s2, s3, sizeTemp, size;
    cout << "Enter values for the first vector:" << endl;
    s1 = input(v1);
    cout << "Enter values for the second vector:" << endl;
    s2 = input(v2);
    cout << "Enter values for the third vector:" << endl;
    s3 = input(v3);
    sizeTemp = merge(v1, s1, v2, s2, temp);          // קודם שניים
    size = merge(temp, sizeTemp, v3, s3, merged);    // ואז התוצאה עם השלישי
    cout << "Merged vector is:" << endl;
    for (int i = 0; i < size; i++)
        cout << merged[i] << " ";
    cout << endl;
    return 0;
}
