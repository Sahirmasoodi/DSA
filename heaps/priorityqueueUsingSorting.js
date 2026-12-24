class PriorityQueue {
    constructor(){
        this.queue = []
    }
    enqueue(value,priority){
      this.queue.push({value,priority})
      this.queue.sort((a,b)=>b.priority-a.priority)
    }
    dequeue(){
      return  this.queue.shift()
    }
    peek(){
        return this.queue[0]
    }
    isEmpty(){
        return this.queue.length==0
    }
}
let test = new PriorityQueue
test.enqueue("headache",2)
test.enqueue("cold",3)
test.enqueue("accident",4)
test.enqueue("fever",1)
console.log(test.dequeue());
console.log(test.queue);
