<?php

namespace Database\Seeders;

use App\Models\Task\Task;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker=Faker::create();
        $tasks=[
            ["title"=>$faker->sentence(4), "description"=>$faker->paragraph(3), "status"=>'pending', 'user_id'=> 1],
            ["title"=>$faker->sentence(4), "description"=>$faker->paragraph(3), "status"=>'in-progress', 'user_id'=> 1],
            ["title"=>$faker->sentence(4), "description"=>$faker->paragraph(3), "status"=>'completed', 'user_id'=> 1],
        ];
        foreach ($tasks as $task) {
            Task::create($task);
        }
    }
}
