const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "10-Minute Avocado Toast Variations",
      excerpt:
        "Quick and delicious avocado toast recipes you can make in under 10 minutes for breakfast or snacks.",
      category: "Breakfast",
      date: "Aug 25, 2023",
      author: "Emily Carter",
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      title: "Classic Italian Pasta Recipes",
      excerpt:
        "From spaghetti carbonara to creamy fettuccine alfredo — discover pasta dishes everyone will love.",
      category: "Dinner",
      date: "Aug 22, 2023",
      author: "Marco Rossi",
      image:
        "https://images.unsplash.com/photo-1604908176997-3c4e8a9a8d3a?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      title: "5 Refreshing Summer Smoothies",
      excerpt:
        "Cool off with these healthy, fruity, and energizing smoothie recipes perfect for summer days.",
      category: "Drinks",
      date: "Aug 19, 2023",
      author: "Sofia Nguyen",
      image:
        "https://images.unsplash.com/photo-1625944194379-df5b2e59954e?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 4,
      title: "Homemade Sushi Rolls for Beginners",
      excerpt:
        "Learn how to roll sushi at home with easy techniques and fresh ingredients anyone can master.",
      category: "Lunch",
      date: "Aug 15, 2023",
      author: "Kenji Tanaka",
      image:
        "https://images.unsplash.com/photo-1617196039897-7e57e59a06e2?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      id: 5,
      title: "Healthy Vegan Buddha Bowls",
      excerpt:
        "Wholesome, plant-based meals packed with flavor, color, and nutrients in one delicious bowl.",
      category: "Vegan",
      date: "Aug 12, 2023",
      author: "Aisha Khan",
      image:
        "https://images.unsplash.com/photo-1543352634-8adfda0d174d?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 6,
      title: "Decadent Chocolate Desserts",
      excerpt:
        "Satisfy your sweet tooth with rich chocolate cakes, brownies, and more irresistible treats.",
      category: "Dessert",
      date: "Aug 8, 2023",
      author: "Daniel Smith",
      image:
        "https://images.unsplash.com/photo-1599785209790-0d1a6c0c5fdb?auto=format&fit=crop&w=1200&q=80",
      avatar: "https://randomuser.me/api/portraits/men/28.jpg",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Latest Recipes
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Discover new flavors, creative ideas, and delicious meals shared by
          our cooking community.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <span className="inline-block bg-blue-500 text-white text-xs px-3 py-1 rounded-full mb-3">
                {post.category}
              </span>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
              <div className="flex items-center text-gray-500 text-sm">
                <span className="mr-3">{post.date}</span>
                <div className="flex items-center">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-6 h-6 rounded-full mr-2"
                  />
                  {post.author}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-12">
        <a
          href="#"
          className="inline-block bg-blue-500 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-600 transition"
        >
          View All Recipes
        </a>
      </div>
    </section>
  );
};

export default Blog;
