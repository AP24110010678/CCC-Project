document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    const MAX_SIZE = 7;

    // --- State ---
    const queue = {
        items: [],
        front: -1,
        rear: -1,

        // This array keeps track of what is visually in the array slots
        // Indices 0 to MAX_SIZE-1
        // We will simulate a linear queue where Front stays at 0 conceptually unless we do circular
        // But the user asked for array representation on the side. 
        // Simple linear queue usually shifts rear. 
        // However, a true array implementation often just moves front pointer until reset.
        // Let's implement a standard linear queue behavior:
        // Enqueue: rear++, Array[rear] = val
        // Dequeue: front++, return Array[front] (leaving empty space)
        // This shows the "drifting" problem of linear queues which is educational.
        // Or we can do a shifting queue (arraylist style).
        // Let's do the "Drifting" Linear Queue because it best demonstrates Front/Rear pointers for student standard queues.
        // But to make it more usable as a continuous sim, let's auto-shift (ArrayList) OR implement Circular.
        // Let's go with **Simple Linear** where indices move, but Reset/Shift when full? 
        // Actually, simple array list style (shift on dequeue) is intuitive for "Queue View" but "Array View" usually implies fixed Front?
        // Let's stick to the most visual one:
        // Simply: Enqueue adds to list. Array view fills up. Dequeue removes from index 0 and SHIFTS everything left.
        // This is O(N) dequeue but visually cleanest "Queue" behavior for a web sim unless specifically teaching Circular Buffers.
        // Wait, the prompt asks for "Overloading" (Overflow) and "Underloading" (Underflow).
        // If we shift every time, we never really hit "Overflow" via pointer exhaustion, only by count.
        // Let's use the pointer approach: Front and Rear move.
        // If Rear hits MAX_SIZE-1, we are Full (even if Front > 0). This demonstrates the "Linear Queue Limit".
        // This allows showing "Overflow" meaningfully even if slots 0-2 are empty.

        // BETTER IDEA for "Simulating workings":
        // Use standard Linear Queue pointers.
        // Front starts at 0. Rear starts at -1.
        // Enqueue: Rear++; Array[Rear] = val.
        // Dequeue: Array[Front] = null; Front++.
        // If Rear == MAX-1, Overflow (even if space at start).
        // This is perfectly educational for "Array Representation".

        data: new Array(MAX_SIZE).fill(null)
    };

    // --- DOM Elements ---
    const queueVisual = document.getElementById('queue-visual');
    const arraySlots = document.querySelectorAll('.array-slot');
    const inputEl = document.getElementById('element-input');
    const enqueueBtn = document.getElementById('enqueue-btn');
    const dequeueBtn = document.getElementById('dequeue-btn');
    const randomBtn = document.getElementById('random-btn');
    const statusMsg = document.getElementById('status-message');
    const frontVal = document.getElementById('front-val');
    const rearVal = document.getElementById('rear-val');
    const sizeVal = document.getElementById('size-val');

    // --- Helpers ---
    function updateStats() {
        // Front is the index of the first element
        // Rear is the index of the last element
        // In this impl: 
        // Initially Front=0, Rear=-1.
        // 1st item: Rear=0. Data at 0.
        // Dequeue: Front becomes 1.

        frontVal.textContent = queue.items.length > 0 ? queue.front : '-';
        rearVal.textContent = queue.items.length > 0 ? queue.rear : '-';
        sizeVal.textContent = queue.items.length;
    }

    function setStatus(msg, type = 'normal') {
        statusMsg.textContent = msg;
        statusMsg.className = 'message ' + type;

        // Auto clear error/success after 3s
        setTimeout(() => {
            if (statusMsg.textContent === msg) {
                statusMsg.textContent = 'Ready';
                statusMsg.className = 'message';
            }
        }, 3000);
    }

    function render() {
        // 1. Render Logical Queue (Flowing list)
        queueVisual.innerHTML = '';
        if (queue.items.length === 0) {
            queueVisual.innerHTML = '<div class="placeholder-text">Empty Queue</div>';
        } else {
            queue.items.forEach((item, idx) => {
                const node = document.createElement('div');
                node.className = 'queue-node';
                if (idx === 0) node.classList.add('head'); // Visual indicator for head
                node.textContent = item;
                queueVisual.appendChild(node);
            });
        }

        // 2. Render Array (Fixed Slots)
        // We use queue.data to show exact array state
        // We also highlight Front and Rear pointers

        arraySlots.forEach((slot, idx) => {
            // Reset classes
            slot.className = 'array-slot class-' + idx;
            slot.textContent = '';

            // Fill content if exists
            if (queue.data[idx] !== null) {
                slot.textContent = queue.data[idx];
                if (idx >= queue.front && idx <= queue.rear) {
                    slot.classList.add('filled');
                } else {
                    slot.classList.add('dequeued');
                }
            }

            // Pointer Highlighting
            if (idx === queue.front) slot.classList.add('active-head');
            if (idx === queue.rear) slot.classList.add('active-rear');
        });

        updateStats();
    }

    // --- Operations ---

    // Initialize
    queue.front = 0;
    queue.rear = -1;

    function enqueue(val) {
        if (!val) {
            setStatus("Please enter a value", "error");
            return;
        }

        // Check Overflow
        // In simple linear array queue, if Rear == MAX-1, we cannot add more
        // even if Front > 0 (unless we shift, but we want to show standard array pitfalls or just simple fill)
        // Let's implement the strict "Rear bounds" check for educational purpose
        // OR simpler: just check size for visual niceness.
        // Let's do Size-based limit but map to Array indices properly?
        // No, let's do the "Drifting" implementation as it's the most explicit Array form.

        if (queue.rear === MAX_SIZE - 1) {
            setStatus("Queue Overflow! (Rear Reached End)", "error");
            return;
        }

        // Add
        queue.rear++;
        queue.data[queue.rear] = val;
        queue.items.push(val); // Keep a clean list for the "Queue View" easier rendering

        setStatus(`Enqueued: ${val}`, "success");
        inputEl.value = '';
        inputEl.focus();
        render();
    }

    function dequeue() {
        // Check Underflow
        if (queue.items.length === 0) {
            setStatus("Queue Underflow! (Queue Empty)", "error");
            return;
        }

        const val = queue.data[queue.front];

        // Remove
        // queue.data[queue.front] = null; // KEEP DATA (User Request: Don't remove from array, just shift pointer)
        queue.front++;
        queue.items.shift(); // Remove from logical tracker

        // Special Reset Case: REMOVED per user request to "just move the front variable"
        // This simulates drifting pointers without efficient reuse
        setStatus(`Dequeued: ${val}`, "success");

        render();

        render();
    }

    // --- Listeners ---
    enqueueBtn.addEventListener('click', () => {
        enqueue(inputEl.value.trim());
    });

    dequeueBtn.addEventListener('click', () => {
        dequeue();
    });

    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enqueue(inputEl.value.trim());
    });

    randomBtn.addEventListener('click', () => {
        const randomVal = Math.floor(Math.random() * 99) + 1;
        enqueue(randomVal.toString());
    });

    // Clear & Fullscreen
    const clearBtn = document.getElementById('clear-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');

    clearBtn.addEventListener('click', () => {
        queue.items = [];
        queue.front = 0;
        queue.rear = -1;
        queue.data.fill(null);
        setStatus("Queue Cleared", "success");
        render();
    });



    // Initial Render
    render();
});
