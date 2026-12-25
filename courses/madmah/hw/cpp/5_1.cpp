#include <iostream>
using namespace std;

const double PI = 3.14159;

int area(int length, int width) {
    return length * width;
}

double area(int radius) {
    return PI * radius * radius;
}

int main() {
    int length, width, radius;
    cout << "Enter length and width of the rectangle:" << endl;
    cin >> length >> width;
    while (length <= 0 || width <= 0) {
        cout << "ERROR" << endl;
        cin >> length >> width;
    }
    cout << area(length, width) << endl;
    cout << "Enter radius of the circle:" << endl;
    cin >> radius;
    while (radius <= 0) {
        cout << "ERROR" << endl;
        cin >> radius;
    }
    cout << area(radius) << endl;
    return 0;
}
