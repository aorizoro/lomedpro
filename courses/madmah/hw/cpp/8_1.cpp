#include <iostream>
using namespace std;

int minJump(int* small, int* big, int sizeSmall, int sizeBig) {
    for (int jump = 0; jump < sizeBig; jump++) {      // מהקטן לגדול: הראשון שמצליח הוא המינימלי
        int step = jump + 1;                          // דילוג 0 = צעד של 1
        int last = (sizeSmall - 1) * step;            // כמה רחוק המספר האחרון
        for (int* start = big; start + last < big + sizeBig; start++) {
            bool same = true;
            int* pBig = start;
            for (int* pSmall = small; pSmall < small + sizeSmall && same; pSmall++) {
                if (*pSmall != *pBig)
                    same = false;
                else if (pSmall < small + sizeSmall - 1)
                    pBig += step;
            }
            if (same)
                return jump;
        }
    }
    return -1;
}

int main() {
    int big[80], small[80], sizeBig, sizeSmall;
    cout << "Enter the size of big:" << endl;
    cin >> sizeBig;
    cout << "Enter " << sizeBig << " numbers:" << endl;
    for (int* p = big; p < big + sizeBig; p++)
        cin >> *p;
    cout << "Enter the size of small:" << endl;
    cin >> sizeSmall;
    cout << "Enter " << sizeSmall << " numbers:" << endl;
    for (int* p = small; p < small + sizeSmall; p++)
        cin >> *p;
    cout << "Size of jump:" << endl;
    cout << minJump(small, big, sizeSmall, sizeBig) << endl;
    return 0;
}
