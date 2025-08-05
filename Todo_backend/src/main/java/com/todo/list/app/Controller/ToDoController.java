package com.todo.list.app.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.todo.list.app.Model.ToDo;
import com.todo.list.app.Service.ToDoService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;




@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:3000")
public class ToDoController {

    @Autowired
    private ToDoService toDoService;

    @GetMapping
    public List<ToDo> getAllTodos(){
        return toDoService.getAllToDO();
    }

    @PostMapping
    public ToDo createTodo(@RequestBody ToDo todo){
        return toDoService.creteToDo(todo);
    }

    @PutMapping("/{id}")
    public ToDo updateToDo(@PathVariable("id") Integer id,@RequestBody ToDo todo){
        return toDoService.updateToDo(id, todo);
    }

    @DeleteMapping("/{id}")
    public void deleteToDo(@PathVariable("id") Integer id){
        toDoService.deleteToDo(id);
    }

}
