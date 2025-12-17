<?php

namespace App\Actions\Auth;

use App\Http\Resources\Auth\TaskResource;
use App\Models\Task\Task;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class AuthActions
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function getAllTask()
    {
        try {
            $data = Task::where('user_id', Auth::user()->id)->select(['*'])->paginate(15);
            return ['status' => true, 'data' => TaskResource::collection($data)];
        } catch (\Throwable $th) {
            Log::error("Error Fetching User's Task" . $th->getMessage());
            return ['status' => false, 'message' => "Unable to fetch task"];
        }
    }

    public function getTaskById($task){
        try {
            if (! $task) {
                return ['status'=>false, 'message'=>"Invalid Task"];
            }
            return['status'=>true, 'data'=>new TaskResource($task)];
        } catch (\Throwable $th) {
            Log::error('Find Task Error: '.$th->getMessage());
            return ['status'=>false, 'message'=>"Unable to get task"];;
        }
    }

    public function updateTask($task, array $data){
        try {
            if (! $task) {
                return ['status'=>false, 'message'=>"Invalid Task"];
            }
            $task->update($data);
            return ['status'=>true, 'message'=>"Task Updated Successfully!"];
        } catch (\Throwable $th) {
            Log::error('Updating Task Error: '.$th->getMessage());
            return ['status'=>false, 'message'=>"Unable to update Task"];
        }
    }

    public function deleteTask($task){
        try {
            if (! $task) {
                return ['status'=>false, 'message'=>"Invalid Task"];
            }
            $task->delete();
            return ['status'=>true, 'message'=>"Task Deleted Successfully!"];;
        } catch (\Throwable $th) {
            Log::error('Deleting Task Error: ', $th->getMessage());

            return ['status'=>false, 'message'=>"Unable to delete Task"];
        }
    }

    public function createTask(array $data){
        try {
            $data['user_id']=Auth::user()->id;
            Task::create($data);
            return ['status'=>true, 'message'=>'Task Created!'];
        } catch (\Throwable $th) {
            Log::error("Error creating Task". $th->getMessage());
            return ['status'=>false, 'message'=>'Task Not Created!'];
        }
    }
}
