package com.todo.list.app.Model;

import jakarta.persistence.*;
import lombok.ToString;

@Entity
@Table(name = "ToDo")
public class ToDo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer Id;

    public ToDo(Integer Id) {
        this.Id = Id;
    }

    private String todo;
    private boolean completed;

    public ToDo(){
    }

    public ToDo(Integer Id,String todo,boolean completed){
        this.Id = Id;
        this.todo = todo;
        this.completed = completed;
    }

    public Integer getId() {
        return Id;
    }

    public String getTodo() {
        return todo;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setId(Integer Id) {
        this.Id = Id;
    }

    public void setTodo(String todo) {
        this.todo = todo;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }


}
