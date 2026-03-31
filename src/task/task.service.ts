import { Injectable } from '@nestjs/common';

type Item = {
  id: number;
  title: string;
};

@Injectable()
export class TaskService {
    
    readonly items: Array<Item> = [
        {
            "id": 1,
            "title": "first title"
        },
        {
            "id": 2,
            "title": "second title"
        },
        {
            "id": 3,
            "title": "third title"
        }
    ];

    getAll() {
        return this.items;
    }

    getFindId(findId: number): Item | undefined {
        const item = this.items.find(a => {
            return a.id === findId
        });
        return item;
    }
}
