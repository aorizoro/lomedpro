#include <iostream>
using namespace std;

int main() {
    int x, y, temp;
    cout << "Enter two numbers:" << endl;
    cin >> x >> y;
    cout << "x=" << x << " ,y=" << y << endl;
    temp = x;    // שומרים את x לפני שדורסים אותו
    x = y;
    y = temp;
    cout << "x=" << x << " ,y=" << y << endl;
    return 0;
}
