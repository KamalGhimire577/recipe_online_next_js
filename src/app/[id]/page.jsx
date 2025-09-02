"use client";

import Link from "next/link";
import { useState } from "react";

export default function RecipeDetail() {
  const [comments, setComments] = useState([
    { id: 1, text: "Really tasty and easy to make!", author: "Alex" },
    { id: 2, text: "Absolutely delicious! Added mushrooms.", author: "Maria" },
  ]);
  const [newComment, setNewComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      { id: Date.now(), text: newComment, author: "You" },
    ]);
    setNewComment("");
  };

  const handleDeleteComment = (id) => {
    setComments(comments.filter((c) => c.id !== id));
  };

  const handleEditComment = (id, text) => {
    setEditingCommentId(id);
    setEditingText(text);
  };

  const handleSaveComment = (id) => {
    setComments(
      comments.map((c) => (c.id === id ? { ...c, text: editingText } : c))
    );
    setEditingCommentId(null);
    setEditingText("");
  };

  const handleDeleteRecipe = () => alert("Recipe deleted!");
  const handleEditRecipe = () => alert("Edit recipe clicked!");

  return (
    <div
      className="min-h-screen flex justify-center items-start py-10"
      style={{
        background: "linear-gradient(120deg, #FFEDD5, #FCA5A5, #F87171)",
      }}
    >
      <div className="max-w-5xl w-full rounded-xl shadow-lg p-6 mx-4 bg-white dark:bg-gray-800 grid md:grid-cols-2 gap-6">
        {/* Left: Image + Buttons */}
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMHJlY2lwZXxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&q=80&w=400"
            alt="Recipe"
            className="rounded-lg w-full h-auto object-cover mb-4"
          />
          <div className="flex w-full gap-4">
            <button
              onClick={handleEditRecipe}
              className="flex-1 bg-red-400 hover:bg-red-500 text-white font-semibold py-2 rounded-lg transition"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDeleteRecipe}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg transition"
            >
              🗑 Delete
            </button>
          </div>
        </div>

        {/* Right: Recipe Details */}
        <div className="flex flex-col justify-start space-y-4">
          <h1 className="text-3xl font-bold text-red-600 dark:text-white">
            Creamy Garlic Chicken
          </h1>
          <p className="text-sm text-green-700 dark:text-green-300 font-medium">
            Category: Dinner
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            A rich and savory chicken recipe perfect for dinner nights.
          </p>

          {/* Prep & Cook Time */}
          <div className="flex gap-4">
            <div className="bg-orange-100 px-3 py-2 rounded-lg">
              <span className="block text-xs text-gray-600 dark:text-gray-300">
                Prep Time
              </span>
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-300">
                15 mins
              </span>
            </div>
            <div className="bg-orange-100 px-3 py-2 rounded-lg">
              <span className="block text-xs text-gray-600 dark:text-gray-300">
                Cook Time
              </span>
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-300">
                30 mins
              </span>
            </div>
          </div>

          <p>
            <strong>Servings:</strong> 4
          </p>

          {/* Ingredients */}
          <div>
            <h3 className="text-xl font-semibold text-red-500 dark:text-red-400 mb-2">
              Ingredients
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-200 text-sm">
              <li>2 chicken breasts</li>
              <li>4 cloves garlic, minced</li>
              <li>1 cup heavy cream</li>
              <li>1 tsp paprika</li>
              <li>Salt and pepper to taste</li>
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-xl font-semibold text-red-500 dark:text-red-400 mb-2">
              Instructions
            </h3>
            <ol className="list-decimal pl-5 space-y-1 text-gray-700 dark:text-gray-200 text-sm">
              <li>Season the chicken and sear until golden.</li>
              <li>Add garlic and sauté until fragrant.</li>
              <li>Pour in cream and let it simmer.</li>
              <li>Return chicken and cook until done.</li>
              <li>Garnish and serve hot.</li>
            </ol>
          </div>
        </div>

        {/* Full width: Comments */}
        <div className="md:col-span-2 mt-6">
          <h2 className="text-xl font-semibold text-red-600 mb-4">
            💬 Comments
          </h2>

          {/* Existing Comments */}
          <div className="space-y-3 mb-4">
            {comments.map((c) => (
              <div
                key={c.id}
                className="p-3 bg-yellow-50 dark:bg-gray-700 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center"
              >
                {editingCommentId === c.id ? (
                  <div className="flex-1 space-y-2">
                    <textarea
                      className="w-full rounded-md border px-3 py-2 text-sm dark:bg-gray-600 dark:text-white"
                      rows={2}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                    />
                    <div className="flex gap-2 mt-1">
                      <button
                        onClick={() => handleSaveComment(c.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingCommentId(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded-md hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="flex-1 text-gray-800 dark:text-gray-200 text-sm mb-2 sm:mb-0">
                      {c.text} <br />
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        – {c.author}
                      </span>
                    </span>
                    <div className="flex gap-2">
                      <Link href="/1/edit">
                        <button
                          onClick={() => handleEditComment(c.id, c.text)}
                          className="text-blue-600 text-xs hover:underline"
                        >
                          Edit
                        </button>
                      </Link>
                      <link href="/1/delete">
                        {" "}
                        <button
                          onClick={() => handleDeleteComment(c.id)}
                          className="text-red-600 text-xs hover:underline"
                        >
                          Delete
                        </button>
                      </link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="space-y-3">
            <textarea
              rows={3}
              placeholder="Write your comment..."
              className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 shadow-sm focus:border-red-500 focus:ring-1 focus:ring-red-500"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition"
            >
              💬 Post Comment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
