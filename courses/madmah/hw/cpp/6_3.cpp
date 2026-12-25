#include <iostream>
using namespace std;

void removeDuplicates(int arr[], int& size) {
    int newSize = 0;
    for (int i = 0; i < size; i++) {
        bool found = false;
        for (int j = 0; j < newSize; j++)      // האם כבר שמרנו אותו
            if (arr[j] == arr[i])
                found = true;
        if (!found) {
            arr[newSize] = arr[i];
            newSize++;
        }
    }
    size = newSize;
}

int main() {
    int arr[100], size = 0, num;
    cout << "Enter up to 100 values, to stop enter 0:" << endl;
    cin >> num;
    while (num != 0 && size < 100) {
        arr[size] = num;
        size++;
        if (size < 100)
            cin >> num;
    }
    removeDuplicates(arr, size);
    cout << "The new vector is:" << endl;
    for (int i = 0; i < size; i++)
        cout << arr[i] << " ";
    cout << endl;
    cout << "Number of elements: " << size << endl;
    return 0;
}
