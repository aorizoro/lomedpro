#include <iostream>
using namespace std;

const int N = 10;

void insertionSort(int arr[], int size) {
    for (int i = 1; i < size; i++) {
        int num = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > num) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = num;
    }
}

// upper = true: המשולש שמעל האלכסון. false: שמתחתיו
void sortTriangle(int mat[N][N], bool upper) {
    int temp[N * N], size = 0, k = 0;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            if ((upper && j > i) || (!upper && j < i)) {
                temp[size] = mat[i][j];
                size++;
            }
    insertionSort(temp, size);
    for (int i = 0; i < N; i++)                 // מחזירים באותו סדר בדיוק
        for (int j = 0; j < N; j++)
            if ((upper && j > i) || (!upper && j < i)) {
                mat[i][j] = temp[k];
                k++;
            }
}

void print(int mat[N][N]) {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++)
            cout << mat[i][j] << " ";
        cout << endl;
    }
}

int main() {
    int mat[N][N];
    cout << "Enter the values:" << endl;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            cin >> mat[i][j];
    cout << "Before sorted:" << endl;
    print(mat);
    sortTriangle(mat, true);
    sortTriangle(mat, false);
    cout << "Sorted matrix:" << endl;
    print(mat);
    return 0;
}
