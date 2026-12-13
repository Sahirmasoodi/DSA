class MinHeap {
  constructor() {
    this.heap = [1, 2, 3, 4, 5];
  }
  getLeftChildIndex(i) {
    return 2 * i + 1;
  }
  getRightChildIndex(i) {
    return 2 * i + 2;
  }
  getParentIndex(i) {
    return Math.floor((i - 1) / 2);
  }
  insertElement(val) {
    this.heap.push(val);
    this.heapifyUp(this.heap.length - 1);
    console.log(this.heap);
    
  }
  heapifyUp(i) {
    while (i > 0) {
      let parentIndex = this.getParentIndex(i);
      if (this.heap[i] < this.heap[parentIndex]) {
        [this.heap[i], this.heap[parentIndex]] = [
          this.heap[parentIndex],
          this.heap[i],
        ];
        i = parentIndex;
      } else {
        break;
      }
    }
  }
  extractElement() {
    let lastIndex = this.heap.length - 1;
    [this.heap[0], this.heap[lastIndex]] = [this.heap[lastIndex], this.heap[0]];
    let min = this.heap.pop();
    this.heapifyDown(0);
    console.log(this.heap);

    return min;
  }
  heapifyDown(i) {
    let curr = i;
    let left = this.getLeftChildIndex(i);
    let right = this.getRightChildIndex(i);
    let n = this.heap.length;
    if (left < n && this.heap[curr] > this.heap[left]) {
      curr = left;
    }
    if (right < n && this.heap[curr] > this.heap[right]) {
      curr = right;
    }
    if (curr != i) {
      [this.heap[curr], this.heap[i]] = [this.heap[i], this.heap[curr]];
      this.heapifyDown(curr);
    }
  }
}
let newHeap = new MinHeap();
newHeap.insertElement(0);
newHeap.extractElement();
