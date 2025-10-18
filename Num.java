import java.util.*;
public class Num {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the first number");
        int a = sc.nextInt();
        System.out.println("2nd");
        int b = sc.nextInt();
        System.out.println("3rd");
        int c = sc.nextInt();
        if(a >= b && a >= c){
            System.out.println("a is biggest");
        }else if(b >= a && b >= c){
            System.out.println("b is biggest");
        }else{
            System.out.println("c is biggest");
        }





        System.out.println();
    }
    
}
