// WRITE A CODE FOR GET INPUT A STRING AND NUMBER  AND PRINT AND REVERCE THE STRING IN C PROGRAMMING LANGUAGE.
#include <stdio.h>
#include <string.h>

int main() {
    char str[100], rev[100];
    int len, i, j;
    int num;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    // Remove newline character if present
    str[strcspn(str, "\n")] = 0;

    printf("Enter a number: ");
    scanf("%d", &num);

    len = strlen(str);

    // Reverse the string
    for(i = len - 1, j = 0; i >= 0; i--, j++) {
        rev[j] = str[i];
    }
    rev[j] = '\0'; // Null-terminate the reversed string

    printf("Original String: %s\n", str);
    printf("Reversed String: %s\n", rev);
    printf("Number entered: %d\n", num);

    return 0;
}