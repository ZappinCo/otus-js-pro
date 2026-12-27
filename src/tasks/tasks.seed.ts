import { Task } from './tasks.service.js';
import { TaskStatus } from './enums/task-status.enum.js';

export const TASKS_SEED: Omit<Task, 'id'>[] = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    status: TaskStatus.TODO,
    ownerId: 1,
  },
  {
    title: 'Add Two Numbers',
    description: 'You are given two non-empty linked lists representing two non-negative integers.',
    status: TaskStatus.IN_PROGRESS,
    ownerId: 1,
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    status: TaskStatus.DONE,
    ownerId: 2,
  },
  {
    title: 'Median of Two Sorted Arrays',
    description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.',
    status: TaskStatus.TODO,
    ownerId: 2,
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters (), {}, and [], determine if the input string is valid.',
    status: TaskStatus.DONE,
    ownerId: 3,
  },
  {
    title: 'Merge Two Sorted Lists',
    description: 'Merge two sorted linked lists and return it as a sorted list.',
    status: TaskStatus.IN_PROGRESS,
    ownerId: 3,
  },
  {
    title: 'Container With Most Water',
    description: 'Find two lines that together with the x-axis form a container that holds the most water.',
    status: TaskStatus.TODO,
    ownerId: 1,
  },
  {
    title: '3Sum',
    description: 'Given an integer array nums, return all the triplets that sum to zero.',
    status: TaskStatus.TODO,
    ownerId: 2,
  },
  {
    title: 'Roman to Integer',
    description: 'Given a roman numeral, convert it to an integer.',
    status: TaskStatus.DONE,
    ownerId: 3,
  },
  {
    title: 'Longest Common Prefix',
    description: 'Write a function to find the longest common prefix string amongst an array of strings.',
    status: TaskStatus.IN_PROGRESS,
    ownerId: 1,
  },
  {
    title: 'Valid Sudoku',
    description: 'Determine if a 9x9 Sudoku board is valid.',
    status: TaskStatus.TODO,
    ownerId: 2,
  },
  {
    title: 'Trapping Rain Water',
    description: 'Given n non-negative integers representing an elevation map, compute how much water it can trap.',
    status: TaskStatus.IN_PROGRESS,
    ownerId: 3,
  },
];