#include <stdio.h>
#include <stdlib.h>

#define MAX 7   // Queue size

int queue[MAX];
int front = -1;
int rear = -1;

// Function to add element
void enqueue(int value) {
    if (rear == MAX - 1) {
        printf("Queue is FULL!\n");
        return;
    }

    if (front == -1) front = 0;

    rear++;
    queue[rear] = value;

    printf("Enqueued: %d\n", value);
}

// Function to remove element
void dequeue() {
    if (front == -1 || front > rear) {
        printf("Queue is EMPTY!\n");
        return;
    }

    printf("Dequeued: %d\n", queue[front]);
    front++;

    if (front > rear) { 
        front = rear = -1;
    }
}

// Function to display queue
void display() {
    if (front == -1) {
        printf("Queue is EMPTY!\n");
        return;
    }

    printf("Queue: ");
    for (int i = front; i <= rear; i++) {
        printf("%d ", queue[i]);
    }
    printf("\n");

    printf("Front = %d, Rear = %d, Size = %d\n",
           front,
           rear,
           (rear == -1 ? 0 : rear - front + 1));
}

int main() {
    int choice, value;

    while (1) {
        printf("\n--- Queue Menu ---\n");
        printf("1. Enqueue\n");
        printf("2. Dequeue\n");
        printf("3. Display\n");
        printf("4. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Enter value: ");
                scanf("%d", &value);
                enqueue(value);
                break;

            case 2:
                dequeue();
                break;

            case 3:
                display();
                break;

            case 4:
                exit(0);

            default:
                printf("Invalid choice!\n");
        }
    }
}
