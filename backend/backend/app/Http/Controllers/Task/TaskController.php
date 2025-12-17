<?php

namespace App\Http\Controllers\Task;

use App\Actions\Auth\AuthActions;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\StoreRequest;
use App\Http\Requests\Auth\UpdateTaskRequest;
use App\Models\Task\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(AuthActions $authActions, Task $task)
    {

        $data=$authActions->getAllTask();
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        return response()->json($data, 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRequest $request,AuthActions $authActions )
    {
        $validate=$request->validated();
        $data=$authActions->createTask($validate);
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        return response()->json($data, 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task, AuthActions $authActions)
    {
        Gate::authorize('view', $task);
        $data=$authActions->getTaskById($task);
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        return response()->json($data, 200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, AuthActions $authActions, Task $task)
    {
        Gate::authorize('update', $task);
        $validated=$request->validated();
        $data=$authActions->updateTask($task, $validated);
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        return response()->json($data, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task, AuthActions $authActions)
    {
        Gate::authorize('delete', $task);
        $data=$authActions->deleteTask($task);
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        return response()->json($data, 200);

    }
}
