#include<bits/stdc++.h>
using namespace std;

int main(){
    string str = "How are you";
    int n=str.size();
    string temp="";
    string ans="";
    for(int i=0;i<n;i++){
        if(str[i]!=' ' || i==n-1){
            temp.push_back(str[i]);
        }
        else{
            reverse(temp.begin(),temp.end());
            ans+=temp;
            temp="";
            if(i!=n-1) {
                ans.push_back(' ');
            }
        }
    }
    cout<<ans<<' ';
    return 0;
}