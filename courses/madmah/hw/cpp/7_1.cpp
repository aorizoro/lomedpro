#include <iostream>
using namespace std;

int binarySearch(int arr[], int size, int num) {
    int low = 0, high = size - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == num)
            return mid;
        if (arr[mid] < num)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;
}

int main() {
    int arr[10], num, place;
    bool sorted;
    cout << "Enter 10 numbers:" << endl;
    do {
        sorted = true;
        for (int i = 0; i < 10; i++)
            cin >> arr[i];
        for (int i = 0; i < 9; i++)
            if (arr[i] >= arr[i + 1])       // גם שווים זה לא תקין
                sorted = false;
        if (!sorted)
            cout << "ERROR" << endl;
    } while (!sorted);

    cout << "Enter 1 number:" << endl;
    cin >> num;
    place = binarySearch(arr, 10, num);
    if (place == -1)
        cout << "Not found" << endl;
    else
        cout << "The number " << num << " was found at index " << place << endl;
    return 0;
}
