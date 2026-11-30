---
layout: page
title: 文章
eyebrow: THE ARCHIVE
description: 所有文章都在这里。
permalink: /archive/
---
{% if site.posts.size > 0 %}
<div class="archive-list">
  {% for post in site.posts %}
  <article class="archive-item">
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y.%m.%d" }}</time>
    <div><h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>{% if post.description %}<p>{{ post.description | escape }}</p>{% endif %}</div>
    <span aria-hidden="true">↗</span>
  </article>
  {% endfor %}
</div>
{% else %}
<p>这里还没有文章。期待你的第一篇文字。</p>
{% endif %}