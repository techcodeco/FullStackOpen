const dummy = (_blogs) => 1

const totalLikes = (blogs) => blogs.reduce((sum, blog) => sum + (blog.likes || 0), 0)

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null

  return blogs.reduce((favorite, blog) => (
    blog.likes > favorite.likes ? blog : favorite
  ))
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null

  const counts = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + 1
    return result
  }, {})

  return Object.entries(counts)
    .map(([author, count]) => ({ author, blogs: count }))
    .reduce((largest, current) => current.blogs > largest.blogs ? current : largest)
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) return null

  const likesByAuthor = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + (blog.likes || 0)
    return result
  }, {})

  return Object.entries(likesByAuthor)
    .map(([author, likes]) => ({ author, likes }))
    .reduce((largest, current) => current.likes > largest.likes ? current : largest)
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
