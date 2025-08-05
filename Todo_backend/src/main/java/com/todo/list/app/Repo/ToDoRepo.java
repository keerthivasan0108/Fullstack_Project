package com.todo.list.app.Repo;


import org.springframework.data.jpa.repository.JpaRepository;

import com.todo.list.app.Model.ToDo;

public interface ToDoRepo extends JpaRepository<ToDo, Integer> {
}