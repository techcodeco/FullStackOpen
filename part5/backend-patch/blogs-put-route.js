// Replace the existing PUT route in part4/phonebook-backend/controllers/blogs.js
// with this version. It accepts the user reference sent by the frontend when a
// blog is liked, while preventing an update from changing the blog's owner.
blogsRouter.put('/:id', async (request, response) => {
  const existingBlog = await Blog.findById(request.params.id)

  if (!existingBlog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  const allowedFields = ['title', 'author', 'url', 'likes']
  const updates = Object.fromEntries(
    Object.entries(request.body).filter(([key]) => allowedFields.includes(key)),
  )

  // Part 5 sends the existing owner reference with a PUT request.
  // Verify that the client is not trying to transfer ownership.
  if (request.body.user) {
    const submittedUserId = typeof request.body.user === 'string'
      ? request.body.user
      : request.body.user.id || request.body.user._id

    if (submittedUserId && existingBlog.user && submittedUserId.toString() !== existingBlog.user.toString()) {
      return response.status(400).json({ error: 'blog owner cannot be changed' })
    }
  }

  const updatedBlog = await Blog.findByIdAndUpdate(
    request.params.id,
    updates,
    { new: true, runValidators: true, context: 'query' },
  ).populate('user', { username: 1, name: 1 })

  return response.json(updatedBlog)
})
