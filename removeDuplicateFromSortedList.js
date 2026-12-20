class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function (head) {
    let current = head;

    while (current && current.next) {
        if (current.val === current.next.val) {
            current.next = current.next.next;
        } else {
            current = current.next;
        }
    }

    return head;
};

// Example usage:
const head = new ListNode(1, new ListNode(1, new ListNode(2)));
const result = deleteDuplicates(head);
const values = [];
for (let node = result; node !== null; node = node.next) {
    values.push(node.val);
}
console.log(values);