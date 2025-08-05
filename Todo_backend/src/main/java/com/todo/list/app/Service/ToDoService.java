package com.todo.list.app.Service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.todo.list.app.Model.ToDo;
import com.todo.list.app.Repo.ToDoRepo;

@Service
public class ToDoService {

    @Autowired
    private ToDoRepo todoRepo;

    public List<ToDo> getAllToDO(){
        return todoRepo.findAll();
    }

    public ToDo creteToDo(ToDo todo){
        return todoRepo.save(todo);
    }

    public ToDo updateToDo(Integer id,ToDo tododetails){
        ToDo todo  = todoRepo.findById(id).orElseThrow();
        todo.setTodo(tododetails.getTodo());
        todo.setCompleted(tododetails.isCompleted());
        return todoRepo.save(todo);
    }

    public void deleteToDo(Integer id){
        todoRepo.deleteById(id);
    }

}